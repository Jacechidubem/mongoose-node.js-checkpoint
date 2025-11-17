// server.js
// Complete solution for the Mongoose checkpoint.
// All required functions are implemented and exported for use in tests or manual use.

require('dotenv').config();
const mongoose = require('mongoose');
const Person = require('./models/person');
const arrayOfPeople = require('./data/arrayofpeople');

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Connection events
const db = mongoose.connection;
db.on('error', (err) => console.error('MongoDB connection error:', err));
db.once('open', () => console.log('Connected to MongoDB Atlas'));

/*
  1) Create and Save a Person
  - createAndSavePerson(done)
*/
const createAndSavePerson = (done) => {
  const person = new Person({
    name: 'John Doe',
    age: 25,
    favoriteFoods: ['Rice', 'Beans']
  });

  person.save((err, data) => {
    if (err) return done(err);
    return done(null, data);
  });
};

/*
  2) Create Many People with model.create()
  - createManyPeople(arrayOfPeople, done)
*/
const createManyPeople = (peopleArray, done) => {
  Person.create(peopleArray, (err, people) => {
    if (err) return done(err);
    return done(null, people);
  });
};

/*
  3) Use model.find() to search by name
  - findPeopleByName(personName, done)
*/
const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, people) => {
    if (err) return done(err);
    return done(null, people);
  });
};

/*
  4) Use model.findOne() to return a single matching document by favorite food
  - findOneByFood(food, done)
*/
const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, person) => {
    if (err) return done(err);
    return done(null, person);
  });
};

/*
  5) Use model.findById() to find a person by _id
  - findPersonById(personId, done)
*/
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, person) => {
    if (err) return done(err);
    return done(null, person);
  });
};

/*
  6) Perform Classic Updates: Find, Edit, then Save
  - findEditThenSave(personId, done)
  Adds "hamburger" to favoriteFoods and saves.
*/
const findEditThenSave = (personId, done) => {
  const foodToAdd = 'hamburger';

  Person.findById(personId, (err, person) => {
    if (err) return done(err);
    if (!person) return done(new Error('Person not found'));

    person.favoriteFoods.push(foodToAdd);

    person.save((err, updatedPerson) => {
      if (err) return done(err);
      return done(null, updatedPerson);
    });
  });
};

/*
  7) Perform New Updates on a Document Using model.findOneAndUpdate()
  - findAndUpdate(personName, done)
  Set person's age to 20 and return the updated document.
*/
const findAndUpdate = (personName, done) => {
  const ageToSet = 20;

  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true, runValidators: true }, // return updated doc
    (err, updatedDoc) => {
      if (err) return done(err);
      return done(null, updatedDoc);
    }
  );
};

/*
  8) Delete One Document Using model.findByIdAndRemove
  - removeById(personId, done)
*/
const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, removedDoc) => {
    if (err) return done(err);
    return done(null, removedDoc);
  });
};

/*
  9) Delete Many Documents with model.remove()
  - removeManyPeople(done)
  Remove all people named "Mary"
*/
const removeManyPeople = (done) => {
  Person.remove({ name: 'Mary' }, (err, result) => {
    if (err) return done(err);
    return done(null, result);
  });
};

/*
 10) Chain Search Query Helpers to Narrow Search Results
 - queryChain(done)
 Find people who like "burritos", sort by name, limit to 2, hide age.
*/
const queryChain = (done) => {
  Person.find({ favoriteFoods: 'burritos' })
    .sort('name')
    .limit(2)
    .select('-age') // exclude 'age' field
    .exec((err, data) => {
      if (err) return done(err);
      return done(null, data);
    });
};

/*
  EXPORT all functions so tests or external scripts can use them.
  The done convention used is callback(err, data) as requested by the checkpoint.
*/
module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};

/*
  If you run this file directly (node server.js), demonstrate usage by running
  a simple sequence (commented out by default). Uncomment to try manually.

  NOTE: Running these operations repeatedly may create duplicates. Use carefully.
*/

// Example manual test runner (uncomment to run):
/*
if (require.main === module) {
  // createAndSavePerson example
  createAndSavePerson((err, data) => {
    if (err) return console.error('createAndSavePerson error:', err);
    console.log('createAndSavePerson result:', data);

    // create many
    createManyPeople(arrayOfPeople, (err, people) => {
      if (err) return console.error('createManyPeople error:', err);
      console.log('createManyPeople result count:', people.length);
      // Close DB connection when done
      mongoose.connection.close();
    });
  });
}
*/
