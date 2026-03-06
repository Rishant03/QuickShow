const isoTimeFormat = (dateTime) => {
    const date = new date(dateTime);
    const localTime = date.toLocalTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    });
    return localTime;
}

export default isoTimeFormat