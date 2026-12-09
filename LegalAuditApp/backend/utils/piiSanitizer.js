class PiiSanitizer {
    constructor() {
        this.redactionMap = new Map();
        this.counter = 0;
    }


    sanitize(text) {
        if (!text) return "";

        let sanitized = text;

        const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
        sanitized = sanitized.replace(emailRegex, (match) => {
            this.counter++;
            const placeholder = `[EMAIL_REDACTED_${this.counter}]`;
            this.redactionMap.set(placeholder, match);
            return placeholder;
        });

        const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
        sanitized = sanitized.replace(phoneRegex, (match) => {
            this.counter++;
            const placeholder = `[PHONE_REDACTED_${this.counter}]`;
            this.redactionMap.set(placeholder, match);
            return placeholder;
        });

        const ssnRegex = /\b\d{3}-\d{2}-\d{4}\b/g;
        sanitized = sanitized.replace(ssnRegex, (match) => {
            this.counter++;
            const placeholder = `[ID_REDACTED_${this.counter}]`;
            this.redactionMap.set(placeholder, match);
            return placeholder;
        });

        return sanitized;
    }

    hydrate(text) {
        if (!text) return "";

        let hydratedText = text;

        for (const [placeholder, originalValue] of this.redactionMap.entries()) {
            hydratedText = hydratedText.split(placeholder).join(originalValue);
        }

        return hydratedText;
    }
}

module.exports = PiiSanitizer;
