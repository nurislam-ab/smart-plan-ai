import { ClerkProvider, SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';
import React from 'react';

const CLERK_FRONTEND_API = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;  // Ensure this is correctly set

const ClerkProviderWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <ClerkProvider publishableKey={CLERK_FRONTEND_API}>
            <SignedIn>
                {children}
            </SignedIn>
            <SignedOut>
                <RedirectToSignIn />
            </SignedOut>
        </ClerkProvider>
    );
};

export default ClerkProviderWrapper;
