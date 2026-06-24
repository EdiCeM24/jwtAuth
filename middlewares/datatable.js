export default (req) => {
  const draw = Number(req.query.draw);

  const start = Number(req.query.start);

  const length = Number(req.query.length);

  return {
    draw,

    limit: length,

    offset: start,
  };
};
