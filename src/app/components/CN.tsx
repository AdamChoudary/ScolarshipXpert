'use client'
import {
	ClerkProvider,
	SignInButton,
	SignedIn,
	SignedOut,
	UserButton,
} from "@clerk/nextjs";

export default function Home() {
	return (
		<>
			<div>
				<ClerkProvider>
					<SignedOut>
						<SignInButton />
					</SignedOut>
					<SignedIn>
						<UserButton />
					</SignedIn>
				</ClerkProvider>
			</div>
		</>
	);
}
