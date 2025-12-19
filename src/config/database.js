const mongoose = require('mongoose');

// Connect with retry/backoff so the app can recover after Atlas IP whitelist changes
const connectDB = () => {
	const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/bookmyshow';
	const options = {
		useNewUrlParser: true,
		useUnifiedTopology: true,
		serverSelectionTimeoutMS: 5000
	};

	let retryCount = 0;
	const maxDelay = 30000; // 30s cap

	const tryConnect = () => {
		mongoose.connect(uri, options)
			.then(() => {
				console.log('✅ MongoDB connected successfully');
			})
			.catch((err) => {
				retryCount += 1;
				const delay = Math.min(maxDelay, 1000 * Math.pow(2, Math.min(retryCount, 6)));
				console.warn('⚠️  MongoDB connection failed (attempt %d). Retrying in %d ms.', retryCount, delay);
				console.warn('Error:', err.message);
				console.warn('If you recently updated Atlas IP whitelist, wait a moment for it to take effect.');
				setTimeout(tryConnect, delay);
			});
	};

	tryConnect();
};

module.exports = connectDB;
