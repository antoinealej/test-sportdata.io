import { Meteor } from 'meteor/meteor';
import axios from 'axios';

Meteor.startup(async () => { });

Meteor.methods({
  async getGamesByDate(date: string) {
    const apiKey = '66657caa22884ac7a1ad3b477a401d7b';
    const dateToFetch = date || new Date().toISOString().split('T')[0]; // Format YYYY-MM-DD
    console.log(`https://api.sportsdata.io/v3/nba/scores/json/GamesByDate/${dateToFetch}?key=${apiKey}`);
    try {
      const response = await axios.get(`https://api.sportsdata.io/v3/nba/scores/json/GamesByDate/${dateToFetch}?key=${apiKey}`);
      return response.data;
    } catch (error) {
      throw new Meteor.Error('api-call-failed', 'Erreur lors de l\'appel à l\'API');
    }
  },
});
