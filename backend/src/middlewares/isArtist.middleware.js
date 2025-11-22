const isArtistMiddleware = (req, res, next) => {
    const user = req.user;
    if(!user || !user.isArtist){
        const error = new Error("Access denied.");
        error.status = 403;
        return err;
    }
    next();
}
module.exports = {isArtistMiddleware};