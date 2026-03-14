/** ***** Function for pagination ******/
const paginate = ({ page, limit }) => {
    // If no limit is given, return null to indicate "no pagination"
    if (!limit) {
        return { offset: null, limit: null };
    }

    const limitInt = parseInt(limit);
    const pageInt = parseInt(page || 1);
    let offset = (pageInt - 1) * limitInt;
    if (offset < 0) {
        offset = 0;
    }

    return {
        offset,
        limit: limitInt
    };
};

module.exports = paginate;