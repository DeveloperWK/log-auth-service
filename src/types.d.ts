export interface CreateUser {
	email: string;
	phone: string;
	full_name: string;
	username: string;
	avatar_url: string;
	password_hash: string;
	organization_id: string;
}
export interface ApiKeyOptions {
	uniqueIdentifier: string;
	secret: string;
}
