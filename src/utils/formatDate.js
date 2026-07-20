export const formatDate = (dateString) => {
    if (!dateString) return ''; 

    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: '2-digit', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'UTC'};

  return date.toLocaleDateString('es-ES', options);
}