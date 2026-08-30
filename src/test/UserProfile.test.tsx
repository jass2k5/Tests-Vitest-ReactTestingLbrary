import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { UserProfile } from './UserProfile';

describe('UserProfile', () => {
    it("retrun a fake api data ",async()=>{

        globalThis.fetch = vi.fn().mockResolvedValue({
            json:async()=> ({name:'jass'})
        });

        render(<UserProfile/>);
        expect(screen.getByText('Loading...')).toBeInTheDocument();
        const WelcomeMessage = await screen.findByText('Welcome, jass');
        expect(WelcomeMessage).toBeInTheDocument();
    })
})