import mongoose from 'mongoose';

export async function connectDB(mongoUri) {
  try {
    await mongoose.connect(mongoUri, {
      autoIndex: true,          // helpful in dev, can disable in prod for performance
      useNewUrlParser: true,    // ensures proper parsing of MongoDB URI
      useUnifiedTopology: true  // uses the new server discovery & monitoring engine
    });

    console.log('✅ MongoDB connected:', mongoUri);
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1); // exit process if connection fails
  }
}
