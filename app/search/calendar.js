const indiaDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' });
export const todayInIndia = () => indiaDate.format(new Date());
