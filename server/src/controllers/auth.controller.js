function register(_request, response) {
  response.status(501).json({ message: 'Auth scaffolding ready. Wire registration next.' })
}

function login(_request, response) {
  response.status(501).json({ message: 'Auth scaffolding ready. Wire login next.' })
}

function logout(_request, response) {
  response.status(501).json({ message: 'Auth scaffolding ready. Wire logout next.' })
}

function me(_request, response) {
  response.status(501).json({ message: 'Auth scaffolding ready. Wire current-user next.' })
}

module.exports = { register, login, logout, me }
