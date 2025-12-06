import argon2 from "argon2";

const hashPasswoard = async (pass: string): Promise<string> => {
	const passHass = await argon2.hash(pass);
	return passHass;
};

const comparePass = async (pass: string, hash: string): Promise<boolean> => {
	return await argon2.verify(pass, hash);
};
export { hashPasswoard, comparePass };
