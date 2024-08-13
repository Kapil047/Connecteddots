export const predicateBy = (prop:any) => {
    return function (a:any, b:any) {
        if (a[prop] > b[prop]) {
            return 1;
        } else if (a[prop] < b[prop]) {
            return -1;
        }
        return 0;
    }
}
export function predicateByDesc(prop:any) {
    return function (a:any, b:any) {
        if (a[prop] < b[prop]) {
            return 1;
        } else if (a[prop] > b[prop]) {
            return -1;
        }
        return 0;
    }
}
export const getUTC = () => {
    let currentTime = new Date(new Date().toUTCString())
    return new Date(currentTime.getTime() + currentTime.getTimezoneOffset() * 60000)
}
export function parseJwt(token:string) {
	if (token == null)
		window.location.href = "/"
	const base64Url = token.split('.')[1];
	const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
	const jsonPayload = decodeURIComponent(
		atob(base64)
			.split('')
			.map(function (c) {
				return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
			})
			.join('')
	);

	return JSON.parse(jsonPayload);
}
export function removespecialcharacters(str:any)
{
    let sb = str.replace(/[^a-zA-Z0-9]/g, "-")
    return sb.toLowerCase();
}
export const getIST = () => {
    let time = new Date()
    time = new Date(time.setTime(getUTC().getTime() + (5 * 60 * 60 * 1000) + (30 * 60 * 1000)))
    return time
}
