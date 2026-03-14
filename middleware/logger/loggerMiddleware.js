
module.exports = function loggerMiddleware(req, res, next) {
    const startTime = Date.now();

    const { method, originalUrl, headers, body } = req;

    console.log('\n=== Incoming Request ===');
    console.log(JSON.stringify({
        API_URL:`${req.protocol}://${req.get('host')}${originalUrl}`,
        METHOD: method,
        HEADERS: headers,
        REQUEST_BODY: body
    }, null, 2));

    const oldSend = res.send;
    res.send = function (data) {
        res.responseBody = data;
        return oldSend.call(this, data);
    };

    res.on('finish', () => {
        const duration = Date.now() - startTime;
        let response;
        try {
            response = typeof res.responseBody === 'string'
            ? JSON.parse(res.responseBody)
            : res.responseBody;
        } catch {
            response = res.responseBody;
        }

        console.log('=== Outgoing Response ===');
        console.log(JSON.stringify({
        STATUSCODE: res.statusCode,
        DURATION: `${duration}ms`,
        RESPONSE_BODY: response
        }, null, 2));
        console.log('===========================Finish\n');
    });
    
    next();
    };