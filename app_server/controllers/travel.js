//var fs = require('fs');
//var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
};


const travel = async (req, res) => {

  await fetch(tripsEndpoint, options)

    .then(response => response.json())

    .then(json => {

      res.render('travel', {
        title: 'Travlr Getaways',
        trips: json
      });

    })

    .catch(err => res.status(500).send(err.message));

};

module.exports = {
  travel
};