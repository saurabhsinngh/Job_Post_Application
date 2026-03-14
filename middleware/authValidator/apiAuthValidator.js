
const jwt = require('jsonwebtoken');
const commonConfig = require('../../config/common');
const {STRING_CONSTANTS} = require('../../constants/string');
const Member = require('../../models/member');

class ApiAuthValidator {
    /** ***** API Auth Validator: Validate Access Token ******/
    async validateAccessToken(req, res, next) {
        try {
            let authHeader = req.headers.authorization;
            if (!authHeader) {
                return res.status(401).json({status: false, message: STRING_CONSTANTS.ACCESS_TOKEN_REQUIRED });
            }

            let parts = authHeader.split(' ');
            if (parts.length !== 2 || parts[0] !== 'Bearer') {
                return res.status(401).json({status: false, message: 'Invalid authorization format' });
            }

            let token = parts[1];

            // Automatically checks expiry
            let decoded = jwt.verify(token, commonConfig.JWT_SECRET);
            req.decoded = decoded;
            let member = await Member.findOne({where: { id: decoded.id } });

            if (!member) {
                return res.status(401).json({ status: false, message: 'Member does not exist'});
            }
            next();

        } catch (error) {
            if (error.name === 'TokenExpiredError') {
                return res.status(401).json({ status: false, message: STRING_CONSTANTS.ACCESS_TOKEN_EXPIRED });
            }
            return res.status(401).json({status: false, message: 'Invalid access token'});
        }
    }

    /** ***** Api auth validator: Method to validate api key ******/
    validateApiKey(req, res, next) {
        const checkUrl = req.url;
        if (checkUrl.includes('privacy_policy')) {
            next();
        } else {
            if (!req.headers['x-api-key']) {
                return res.status(401).send({'status': false, 'message': STRING_CONSTANTS.API_KEY_NOT_FOUND });
            } else {
                let key = commonConfig.API_KEY;
                if (req.headers['x-api-key'] == key) {
                    next();
                } else {
                    return res.status(401).send({'status': false, 'message': STRING_CONSTANTS.INVALID_APIKEY });
                }
            }
        }
    }
}

module.exports = new ApiAuthValidator();
