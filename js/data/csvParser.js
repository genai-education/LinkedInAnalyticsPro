/**
 * LinkedIn Analytics Pro - CSV Parser
 * Handles parsing and validation of LinkedIn export CSV files
 */

class CSVParser {
    constructor() {
        this.supportedEncodings = ['utf-8', 'utf-16', 'iso-8859-1'];
        this.maxFileSize = 50 * 1024 * 1024; // 50MB
        this.maxRows = 100000; // Maximum rows to process
    }

    /**
     * Parse CSV file
     */
    async parseFile(file) {
        try {
            // Validate file
            const validation = this.validateFile(file);
            if (!validation.valid) {
                throw new Error(validation.error);
            }

            // Read file content
            const content = await this.readFile(file);
            
            // Parse CSV content
            const parsed = this.parseCSV(content);
            
            // Validate and clean data
            const cleaned = this.cleanData(parsed);
            
            return {
                success: true,
                data: cleaned,
                filename: file.name,
                size: file.size,
                rows: cleaned.length,
                columns: cleaned.length > 0 ? Object.keys(cleaned[0]).length : 0,
                timestamp: Date.now()
            };
        } catch (error) {
            console.error('CSV parsing error:', error);
            return {
                success: false,
                error: error.message,
                filename: file.name,
                size: file.size
            };
        }
    }

    /**
     * Validate file before parsing
     */
    validateFile(file) {
        // Check file type
        if (!file.name.toLowerCase().endsWith('.csv')) {
            return {
                valid: false,
                error: ERROR_MESSAGES.fileUpload.invalidFormat
            };
        }

        // Check file size
        if (file.size > this.maxFileSize) {
            return {
                valid: false,
                error: ERROR_MESSAGES.fileUpload.fileTooLarge
            };
        }

        // Check if file is empty
        if (file.size === 0) {
            return {
                valid: false,
                error: ERROR_MESSAGES.fileUpload.noData
            };
        }

        return { valid: true };
    }

    /**
     * Read file content
     */
    readFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = (event) => {
                resolve(event.target.result);
            };
            
            reader.onerror = () => {
                reject(new Error('Failed to read file'));
            };
            
            // Try to detect encoding and read accordingly
            reader.readAsText(file, 'utf-8');
        });
    }

    /**
     * Parse CSV content into array of objects
     */
    parseCSV(content) {
        if (!content || content.trim() === '') {
            throw new Error(ERROR_MESSAGES.fileUpload.noData);
        }

        const lines = this.splitLines(content);
        if (lines.length === 0) {
            throw new Error(ERROR_MESSAGES.fileUpload.noData);
        }

        // Parse header row
        const headers = this.parseLine(lines[0]);
        if (headers.length === 0) {
            throw new Error('No headers found in CSV file');
        }

        // Parse data rows
        const data = [];
        const maxRows = Math.min(lines.length - 1, this.maxRows);

        for (let i = 1; i <= maxRows; i++) {
            if (lines[i] && lines[i].trim()) {
                try {
                    const values = this.parseLine(lines[i]);
                    const row = {};
                    
                    // Map values to headers
                    headers.forEach((header, index) => {
                        row[header] = values[index] || '';
                    });
                    
                    data.push(row);
                } catch (error) {
                    console.warn(`Error parsing line ${i + 1}:`, error);
                    // Continue with other rows
                }
            }
        }

        if (data.length === 0) {
            throw new Error(ERROR_MESSAGES.fileUpload.noData);
        }

        return data;
    }

    /**
     * Split content into lines, handling different line endings
     */
    splitLines(content) {
        // Handle different line endings: \r\n, \n, \r
        return content.split(/\r\n|\n|\r/);
    }

    /**
     * Parse a single CSV line, handling quoted fields
     */
    parseLine(line) {
        const result = [];
        let current = '';
        let inQuotes = false;
        let i = 0;

        while (i < line.length) {
            const char = line[i];
            const nextChar = line[i + 1];

            if (char === '"') {
                if (inQuotes && nextChar === '"') {
                    // Escaped quote
                    current += '"';
                    i += 2;
                } else {
                    // Toggle quote state
                    inQuotes = !inQuotes;
                    i++;
                }
            } else if (char === ',' && !inQuotes) {
                // Field separator
                result.push(current.trim());
                current = '';
                i++;
            } else {
                current += char;
                i++;
            }
        }

        // Add the last field
        result.push(current.trim());

        return result;
    }

    /**
     * Clean and validate parsed data
     */
    cleanData(data) {
        return data.map(row => {
            const cleaned = {};
            
            Object.entries(row).forEach(([key, value]) => {
                // Clean column names
                const cleanKey = key.trim().replace(/[^\w\s]/g, '').replace(/\s+/g, ' ');
                
                // Clean values
                let cleanValue = value;
                if (typeof value === 'string') {
                    cleanValue = value.trim();
                    
                    // Remove surrounding quotes if present
                    if (cleanValue.startsWith('"') && cleanValue.endsWith('"')) {
                        cleanValue = cleanValue.slice(1, -1);
                    }
                    
                    // Convert empty strings to null
                    if (cleanValue === '') {
                        cleanValue = null;
                    }
                }
                
                cleaned[cleanKey] = cleanValue;
            });
            
            return cleaned;
        }).filter(row => {
            // Remove completely empty rows
            return Object.values(row).some(value => value !== null && value !== '');
        });
    }

    /**
     * Detect LinkedIn data type from filename and headers
     */
    detectDataType(filename, headers) {
        const name = filename.toLowerCase();
        
        // Check against known LinkedIn file patterns
        for (const [type, config] of Object.entries(LINKEDIN_DATA_TYPES)) {
            if (name.includes(type) || name.includes(config.filename.toLowerCase())) {
                // Verify headers match expected columns
                const matchingHeaders = config.columns.filter(col => 
                    headers.some(header => 
                        header.toLowerCase().includes(col.toLowerCase()) ||
                        col.toLowerCase().includes(header.toLowerCase())
                    )
                );
                
                if (matchingHeaders.length >= Math.floor(config.columns.length * 0.5)) {
                    return {
                        type,
                        confidence: matchingHeaders.length / config.columns.length,
                        config
                    };
                }
            }
        }
        
        return {
            type: 'unknown',
            confidence: 0,
            config: null
        };
    }

    /**
     * Validate data against expected schema
     */
    validateData(data, dataType) {
        if (!data || data.length === 0) {
            return {
                valid: false,
                errors: ['No data to validate']
            };
        }

        const errors = [];
        const config = LINKEDIN_DATA_TYPES[dataType];
        
        if (!config) {
            return {
                valid: true,
                errors: [],
                warnings: ['Unknown data type, skipping validation']
            };
        }

        // Check for required columns
        const headers = Object.keys(data[0]);
        const missingColumns = config.columns.filter(col => 
            !headers.some(header => 
                header.toLowerCase().includes(col.toLowerCase()) ||
                col.toLowerCase().includes(header.toLowerCase())
            )
        );

        if (missingColumns.length > 0) {
            errors.push(`Missing expected columns: ${missingColumns.join(', ')}`);
        }

        // Validate data quality
        const sampleSize = Math.min(100, data.length);
        let emptyRows = 0;
        
        for (let i = 0; i < sampleSize; i++) {
            const row = data[i];
            const values = Object.values(row);
            
            if (values.every(val => !val || val.toString().trim() === '')) {
                emptyRows++;
            }
        }

        if (emptyRows > sampleSize * 0.5) {
            errors.push('Too many empty rows detected');
        }

        return {
            valid: errors.length === 0,
            errors,
            warnings: [],
            quality: {
                totalRows: data.length,
                emptyRows,
                completeness: 1 - (emptyRows / sampleSize)
            }
        };
    }

    /**
     * Parse multiple files
     */
    async parseFiles(files) {
        const results = [];
        
        for (const file of files) {
            const result = await this.parseFile(file);
            
            if (result.success) {
                // Detect data type
                const headers = result.data.length > 0 ? Object.keys(result.data[0]) : [];
                const detection = this.detectDataType(file.name, headers);
                result.dataType = detection.type;
                result.confidence = detection.confidence;
                
                // Validate data
                const validation = this.validateData(result.data, detection.type);
                result.validation = validation;
            }
            
            results.push(result);
        }
        
        return results;
    }

    /**
     * Convert data back to CSV
     */
    toCSV(data, headers = null) {
        if (!data || data.length === 0) {
            return '';
        }

        const csvHeaders = headers || Object.keys(data[0]);
        const csvRows = [csvHeaders];

        data.forEach(row => {
            const csvRow = csvHeaders.map(header => {
                let value = row[header] || '';
                
                // Escape quotes and wrap in quotes if necessary
                if (typeof value === 'string') {
                    if (value.includes('"')) {
                        value = value.replace(/"/g, '""');
                    }
                    if (value.includes(',') || value.includes('\n') || value.includes('"')) {
                        value = `"${value}"`;
                    }
                }
                
                return value;
            });
            
            csvRows.push(csvRow);
        });

        return csvRows.map(row => row.join(',')).join('\n');
    }
}

// Create global instance
const csvParser = new CSVParser();

// Make available globally
window.CSVParser = CSVParser;
window.csvParser = csvParser;
