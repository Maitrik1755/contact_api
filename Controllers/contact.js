import { Contact } from "../Models/Contact.js";



export const getAllContacts = async (req, res) => {
    let userContacts = await Contact.find();
    if (!userContacts) return res.json({ message: "No contact found", success: false })

    res.json({ message: "contact fetched", success: true, userContacts })
}
export const newContact = async (req, res) => {

    const { name, email, phone, type } = req.body;
    if (name == "" || email == "" || phone == "" || type == "")
        return res.json({ message: "All fields are required", success: false })

    let saveContact = await Contact.create({ name, email, phone, type, user: req.user })

    res.json({ message: "Contact saved successfully", sucess: true, saveContact })
}

export const getContactById = async (req, res) => {
    const id = req.params.id;

    const userContact = await Contact.findById(id);
    if (!userContact) return res.json({ message: "No contact found", success: false })

    res.json({ message: "Contact fetahced ", success: true, userContact })
}

export const updateContactById = async (req, res) => {
    const id = req.params.id;
    const { name, email, phone, type } = req.body;

    let updatedContact = await Contact.findByIdAndUpdate(id, { name, email, phone, type }, { new: true })

    if (!updateContactById) return res.json({ message: "No contact found", success: false })

    res.json({ message: "contact updated successfully", success: true, updatedContact })
}
export const deleteContactById = async (req, res) => {
    const id = req.params.id;

    let deleteContact = await Contact.findByIdAndDelete(id)

    if (!deleteContact) return res.json({ message: "No contact found", success: false })

    res.json({ message: "contact deleted successfully", success: true })
}

export const getContactByUserId = async (req,res) => {
     const id = req.params.id;

    const userContact = await Contact.find({user : id});
    if (!userContact) return res.json({ message: "No contact found", success: false })

    res.json({ message: "User specific Contact fetahced ", success: true, userContact })
}  
