import express from "express";
import { deleteContactById, getAllContacts, getContactById, newContact, updateContactById, getContactByUserId } from "../Controllers/contact.js";
import { IsAuthenticated } from "../Middlewares/Auth.js";

const router = express.Router();

router.post('/new', IsAuthenticated, newContact)

router.get('/' , getAllContacts)

router.get('/:id' , getContactById)

router.put('/:id' , IsAuthenticated ,updateContactById)

router.delete('/:id',IsAuthenticated,  deleteContactById)

router.get('/user/:id', getContactByUserId)

export default router;