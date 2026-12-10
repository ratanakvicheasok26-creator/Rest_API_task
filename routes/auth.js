const express = require('express');
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const db = require('../db')
const requireAuth = require('../middleware/auth')

const router = express.Router()