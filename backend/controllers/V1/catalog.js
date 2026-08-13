const gameModel = require("../../models/game");

exports.create = async (req, res) => {
  const {
    title,
    description,
    image,
    slug,
    shortDescription,
    gallery,
    genres,
    platforms,
    publisher,
    developer,
    releaseDate,
    price,
    ratingAverage,
    commentCount,
    ratingCount,
    status,
    href,
    systemRequirements,
    category,
  } = req.body;


  const game = await gameModel.create({
    title,
    creator: req.user._id,
    description,
    image: req.file.filename,
    slug,
    shortDescription,
    gallery,
    genres,
    platforms,
    publisher,
    developer,
    releaseDate,
    price,
    ratingAverage,
    commentCount,
    ratingCount,
    status,
    href,
    systemRequirements,
    category,
  });

  const maingame = await gameModel.findById(game._id).populate("creator", "-password");

  return res.status(201).json({ game: maingame });

};
