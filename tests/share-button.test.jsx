import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ShareButton } from '../src/components/ShareButton/ShareButton.jsx';

describe('ShareButton', () => {
    const originalShare = navigator.share;
    const originalClipboard = navigator.clipboard;

    afterEach(() => {
        Object.defineProperty(navigator, 'share', {
            configurable: true,
            writable: true,
            value: originalShare,
        });
        Object.defineProperty(navigator, 'clipboard', {
            configurable: true,
            writable: true,
            value: originalClipboard,
        });
        vi.restoreAllMocks();
    });

    it('invokes navigator.share when Web Share API is available', async () => {
        const shareMock = vi.fn().mockResolvedValue(undefined);
        Object.defineProperty(navigator, 'share', {
            configurable: true,
            writable: true,
            value: shareMock,
        });

        const user = userEvent.setup();
        render(
            <ShareButton
                title="Luna Velvet"
                text="Bio"
                url="https://linkhub.example.com/luna-velvet"
            />,
        );

        await user.click(screen.getByRole('button', { name: /compartir perfil/i }));
        expect(shareMock).toHaveBeenCalledWith({
            title: 'Luna Velvet',
            text: 'Bio',
            url: 'https://linkhub.example.com/luna-velvet',
        });
    });

    it('ignores AbortError from navigator.share silently', async () => {
        const abortError = new DOMException('Cancelled', 'AbortError');
        const shareMock = vi.fn().mockRejectedValue(abortError);
        const writeTextMock = vi.fn().mockResolvedValue(undefined);

        const user = userEvent.setup();
        Object.defineProperty(navigator, 'share', {
            configurable: true,
            writable: true,
            value: shareMock,
        });
        Object.defineProperty(navigator, 'clipboard', {
            configurable: true,
            writable: true,
            value: { writeText: writeTextMock },
        });
        render(
            <ShareButton
                title="Luna Velvet"
                text="Bio"
                url="https://linkhub.example.com/luna-velvet"
            />,
        );

        await user.click(screen.getByRole('button', { name: /compartir perfil/i }));
        expect(writeTextMock).not.toHaveBeenCalled();
        expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });

    it('falls back to clipboard.writeText and announces confirmation via role="status"', async () => {
        const writeTextMock = vi.fn().mockResolvedValue(undefined);
        const user = userEvent.setup();
        Object.defineProperty(navigator, 'share', {
            configurable: true,
            writable: true,
            value: undefined,
        });
        Object.defineProperty(navigator, 'clipboard', {
            configurable: true,
            writable: true,
            value: { writeText: writeTextMock },
        });
        render(
            <ShareButton
                title="Luna Velvet"
                text="Bio"
                url="https://linkhub.example.com/luna-velvet"
            />,
        );

        await user.click(screen.getByRole('button', { name: /compartir perfil/i }));
        expect(writeTextMock).toHaveBeenCalledWith('https://linkhub.example.com/luna-velvet');

        const status = await screen.findByRole('status');
        expect(status).toHaveTextContent(/enlace copiado/i);
    });
});
