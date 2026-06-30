// lookups.js — driver / team helpers
import { DRIVERS, TEAMS } from './data';

export const DR = (id) => DRIVERS.find(d => d.id === id) || {};
export const TM = (id) => TEAMS[id] || {};
export const driverTeam = (id) => TM(DR(id).team);
