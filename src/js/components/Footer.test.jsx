import { vi, describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Footer from '@/js/components/Footer';

// Add mocks
vi.mock('@/js/components/Copy', () => ({
    default: () => <div data-testid="copy-component">Mocked Copy</div>
}));
vi.mock('@/js/components/Img', () => ({
    default: () => null
}));

// Mock the image imports
vi.mock('@/img/svg/logo-instagram.svg', () => ({ default: 'instagram.svg' }));
vi.mock('@/img/comp/logo-tumblr.png', () => ({ default: 'tumblr.png' }));
vi.mock('@/img/comp/logo-github.png', () => ({ default: 'github.png' }));
vi.mock('@/img/svg/logo-x.svg', () => ({ default: 'x.svg' }));
vi.mock('@/img/comp/logo-linkedin.png', () => ({ default: 'linkedin.png' }));

// Mock CSS Modules
vi.mock('./Footer.module.css', () => ({
    footer: 'footer-style',
    footerContainer: 'footer-container-style',
    socialLinks: 'social-links-style',
    attribution: 'attribution-style'
}));

describe('Footer Component', () => {
    test('renders footer with correct structure', () => {
        render(<Footer />);
        const footerElement = screen.getByRole('contentinfo');
        expect(footerElement).toBeInTheDocument();
    });

    test('renders all social media links and attribution link with correct attributes', () => {
        render(<Footer />);

        const expectedLinks = [
            'https://www.instagram.com/bobrumbly/',
            'https://bobrumbly.com',
            'https://github.com/NickSneed/',
            'https://x.com/BobRumbly',
            'https://creativecommons.org/licenses/by/4.0/deed.en'
        ];

        const links = screen.getAllByRole('link');
        expect(links).toHaveLength(expectedLinks.length);

        links.forEach((link, index) => {
            expect(link).toHaveAttribute('href', expectedLinks[index]);
            expect(link).toHaveAttribute('target', '_blank');
            expect(link).toHaveAttribute('rel', 'noopener noreferrer');
        });
    });

    test('renders with correct styles from CSS modules', () => {
        render(<Footer />);
        const footerDiv = screen.getByRole('contentinfo').firstChild;
        expect(footerDiv).toHaveClass('footer-style');
        expect(footerDiv.firstChild).toHaveClass('footer-container-style');
    });

    test('renders Copy component', () => {
        render(<Footer />);
        const copyElement = screen.getByTestId('copy-component');
        expect(copyElement).toBeInTheDocument();
    });
});
