export const VALIDATE = body => Boolean(body && !Array.isArray(body) && typeof body === "object" && Object.keys(body).length === 0);
