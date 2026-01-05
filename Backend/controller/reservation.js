export const sendReservation = async (req, res, next) => {
  try {
    const { firstName, lastName, email, phone, date, time } = req.body;

    if (!firstName || !lastName || !email || !phone || !date || !time) {
      return next(new ErrorHandler("Please fill full form", 400));
    }

    await Reservation.create({
      firstName,
      lastName,
      email,
      phone,
      date,
      time
    });

    res.status(201).json({
      success: true,
      message: "Reservation successful"
    });

  } catch (error) {
    return next(new ErrorHandler(error.message, 400));
  }
};
