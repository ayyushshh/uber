import expressAsyncHandler from "express-async-handler";
import { getAddressCordinate } from "../services/maps.service.js";
import { z } from "zod"

const searchAddressValidation = z.object({
    address: z.string().trim().max(100)
}).strict();

export const getCoordinates = expressAsyncHandler(async (req, res) => {
    try {
        const { address } = await req.body;
        const isValid = searchAddressValidation.safeParse({
            address
        })

        if (!isValid.success) {
            const errorMsg = isValid.error.issues?.[0]?.message || isValid.error.message;
            return res.status(400).json({ message: errorMsg });
        }

        const details = await getAddressCordinate(isValid.data.address);
        return res.status(200).json(details)
    } catch (error) {
        console.log(error);
        res.status(404).json({
            mssg: "Coordinates not found"
        })
    }
})
