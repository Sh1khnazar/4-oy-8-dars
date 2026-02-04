const checkRole = allowedRoles => {
	return (req, res, next) => {
		const userRole = req.headers['role']

		if (!allowedRoles.includes(userRole)) {
			return res.status(403).json({ message: 'Sizga ruxsat berilmagan!' })
		}
		next()
	}
}

module.exports = checkRole
