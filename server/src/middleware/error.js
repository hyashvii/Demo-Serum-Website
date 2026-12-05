export const notFound = (req, res) => res.status(404).json({ error: 'Not found' });
export const onError = (err, req, res, next) => res.status(500).json({ error: err.message });
