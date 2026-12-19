import { vi } from 'vitest';
import '@testing-library/jest-dom/vitest';

// Global mock for strings utility
vi.mock('@/js/utils/strings.js', () => {
    return {
        default: function (key, isParse, values) {
            // Handle different string types
            if (isParse) {
                return `<parsed>${key}</parsed>`;
            }

            // Handle function strings with values
            if (values) {
                return `mocked ${key} with ${values.join(',')}`;
            }

            // Handle static strings
            return `mocked ${key}`;
        }
    };
});
