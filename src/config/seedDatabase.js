// Seed initial data to MongoDB
const mongoose = require('mongoose');
require('dotenv').config();

const User = require('../models/User');
const Movie = require('../models/Movie');
const Theater = require('../models/Theater');
const Show = require('../models/Show');

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seed...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Seed Movies (Tamil Movies with Real Posters)
    const movies = [
      {
        title: 'Vikram',
        description: 'A high-octane action thriller about a RAW agent investigating a series of assassinations',
        genre: ['Action', 'Thriller'],
        duration: 176,
        releaseDate: new Date('2022-06-03'),
        language: ['Tamil'],
        rating: 8.5,
        posterUrl: 'https://images.cinemaexpress.com/upload/resize_400X600/web/en/movies/vikram2022.jpg',
        director: 'Lokesh Kanagaraj',
        cast: ['Kamal Haasan', 'Vijay Sethupathi', 'Fahadh Faasil']
      },
      {
        title: 'Jai Bhim',
        description: 'A powerful courtroom drama exposing the caste system and police brutality in India',
        genre: ['Drama', 'Legal'],
        duration: 164,
        releaseDate: new Date('2021-11-02'),
        language: ['Tamil'],
        rating: 8.6,
        posterUrl: 'https://images.cinemaexpress.com/upload/resize_400X600/web/en/movies/jaibhim.jpg',
        director: 'T.J. Gnanavel',
        cast: ['Suriya', 'Lijomol Jose', 'Prakash Raj']
      },
      {
        title: 'Soorarai Pottru',
        description: 'An inspiring biographical drama about a man who dreams of starting a low-cost airline',
        genre: ['Drama', 'Biography'],
        duration: 140,
        releaseDate: new Date('2020-11-12'),
        language: ['Tamil'],
        rating: 8.3,
        posterUrl: 'https://images.cinemaexpress.com/upload/resize_400X600/web/en/movies/sooriapottru.jpg',
        director: 'Sudha Kongara',
        cast: ['Suriya', 'Aparna Balamurali', 'Paresh Rawal']
      },
      {
        title: 'Master',
        description: 'A deadly game between a high school principal and a young man with a troubled past',
        genre: ['Action', 'Thriller'],
        duration: 149,
        releaseDate: new Date('2021-01-13'),
        language: ['Tamil'],
        rating: 8.1,
        posterUrl: 'https://images.cinemaexpress.com/upload/resize_400X600/web/en/movies/master2021.jpg',
        director: 'Lokesh Kanagaraj',
        cast: ['Thalapathy Vijay', 'Vijay Sethupathi', 'Arjun Das']
      },
      {
        title: 'Enthiran',
        description: 'A sci-fi action film about a humanoid robot created by a scientist',
        genre: ['Sci-Fi', 'Action'],
        duration: 158,
        releaseDate: new Date('2010-09-24'),
        language: ['Tamil'],
        rating: 7.9,
        posterUrl: 'https://images.cinemaexpress.com/upload/resize_400X600/web/en/movies/enthiran.jpg',
        director: 'S. Shankar',
        cast: ['Rajinikanth', 'Aishwarya Rai', 'Danny Denzongpa']
      },
      {
        title: 'Kabali',
        description: 'A stylish action thriller about a man returning after 25 years in prison',
        genre: ['Action', 'Crime'],
        duration: 154,
        releaseDate: new Date('2016-07-22'),
        language: ['Tamil'],
        rating: 7.5,
        posterUrl: 'https://images.cinemaexpress.com/upload/resize_400X600/web/en/movies/kabali.jpg',
        director: 'Pa. Ranjith',
        cast: ['Rajinikanth', 'Radhika Apte', 'Winston Chao']
      }
    ];

    const movieCount = await Movie.countDocuments();
    if (movieCount === 0) {
      await Movie.insertMany(movies);
      console.log(`✅ Seeded ${movies.length} movies`);
    } else {
      console.log(`⏭️  Movies already exist (${movieCount} found)`);
    }

    // Seed Theaters
    const theaters = [
      {
        name: 'PVR Cinemas',
        city: 'Mumbai',
        location: {
          address: '123 Main Street, Mumbai',
          latitude: 19.0760,
          longitude: 72.8777
        }
      },
      {
        name: 'Inox',
        city: 'Mumbai',
        location: {
          address: '456 Park Avenue, Mumbai',
          latitude: 19.1136,
          longitude: 72.8697
        }
      },
      {
        name: 'IMAX',
        city: 'Delhi',
        location: {
          address: '789 MG Road, Delhi',
          latitude: 28.5244,
          longitude: 77.2066
        }
      }
    ];

    const theaterCount = await Theater.countDocuments();
    if (theaterCount === 0) {
      await Theater.insertMany(theaters);
      console.log(`✅ Seeded ${theaters.length} theaters`);
    } else {
      console.log(`⏭️  Theaters already exist (${theaterCount} found)`);
    }

    console.log('🎉 Database seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

// Run if executed directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
