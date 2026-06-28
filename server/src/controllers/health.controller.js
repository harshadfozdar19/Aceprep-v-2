function healthCheck(_request, response) {
  response.json({
    status: 'ok',
    service: 'aceprep-api',
    timestamp: new Date().toISOString(),
  })
}

module.exports = { healthCheck }
