import { FirebaseError } from "firebase/app";

export function authErrorMessage(e: unknown): string {
	const code = e instanceof FirebaseError ? e.code : "";
	switch (code) {
		case "auth/invalid-credential":
		case "auth/wrong-password":
		case "auth/user-not-found":
		case "auth/missing-password":
			return "E-mail nebo heslo nesedí.";
		case "auth/invalid-email":
		case "auth/missing-email":
			return "Zadej platný e-mail.";
		case "auth/too-many-requests":
			return "Příliš mnoho pokusů. Zkus to za chvíli.";
		case "auth/network-request-failed":
			return "Nepodařilo se připojit. Zkontroluj internet.";
		default:
			return "Něco se nepovedlo. Zkus to znovu.";
	}
}
