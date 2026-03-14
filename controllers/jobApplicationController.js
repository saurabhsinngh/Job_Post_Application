const JobApplication = require('../models/jobApplication');
const { Op } = require('sequelize');
const paginate = require('../helper/paginate');
const moment = require('moment');

class JobApplicationController {

    /** ***** Create Job Application ******/
    async create(req, res) {
        try {
            let { job_title, location, about, description, status } = req.body;

            let dataToCreate = {
                job_title,
                location,
                about,
                description,
                status: status || 'ACTIVE',
                created_by: req.decoded?.id || 0,
            };

            let response = await JobApplication.create(dataToCreate);

            return res.status(201).json({status: true, message: "Job application added successfully", data: response });
        } catch (error) {
            return res.status(500).json({ status: false, message: error.message });
        }
    }

    /** ***** Update Job Application ******/
    async update(req, res) {
        try {
            let jobApplicationId = req.params.id;
            let { job_title, location, about, description, status } = req.body;
            let jobApplication = await JobApplication.findOne({ where: { id: jobApplicationId } });

            if (!jobApplication) {
                return res.status(404).json({ status: false, message: "Job application does not exists." });
            }

            let updateData = {
                job_title,
                location,
                about,
                description,
                status,
            };

            await JobApplication.update(updateData, { where: { id: jobApplicationId } });
            let response = await JobApplication.findOne({ where: { id: jobApplicationId } });

            return res.status(200).json({ status: true, message: "Job application updated successfully", data: response });
        } catch (error) {
            return res.status(500).json({ status: false, message: error.message });
        }
    }

    /** ***** Job List with Pagination ******/
    async list(req, res) {
        try {
            let { page, limit, search, status } = req.query;
            let { offset, limit: parsedLimit } = paginate({ page, limit });

            let where = {};
            if (status) {
                where.status = status;
            }

            if (search) {
                where[Op.or] = [
                    { job_title: { [Op.like]: `%${search}%` } },
                    { location: { [Op.like]: `%${search}%` } }
                ];
            }

            let { count, rows } = await JobApplication.findAndCountAll({
                where,
                offset,
                limit: parsedLimit,
                order: [['id', 'DESC']]
            });

            let pageData = page ? parseInt(page) : 1;
            let totalPage = parsedLimit ? Math.ceil(count / parsedLimit) : 1;

            return res.status(200).json({ status: true, message: "Job application fetched successfully", currentPage: pageData, totalPage, totalCount: count, data: rows });
        } catch (error) {
            return res.status(500).json({ status: false, message: error.message });
        }
    }

    /** ***** Get Job By Id ******/
    async getById(req, res) {
        try {
            let jobApplicationId = req.params.id;
            let data = await JobApplication.findOne({ where: { id: jobApplicationId }});

            if (!data) {
                return res.status(400).json({ status: false, message: "Job application does not exists."});
            }

            return res.status(200).json({ status: true, message: "Job application fetched successfully", data: data });
        } catch (error) {
            return res.status(500).json({ status: false, message: error.message });
        }
    }

    /** ***** Delete Job ******/
    async delete(req, res) {
        try {
            let jobApplicationId = req.params.id;
            let jobApplication = await JobApplication.findOne({ where: { id: jobApplicationId } });

            if (!jobApplication) {
                return res.status(400).json({ status: false, message: "Job application does not exists." });
            }

            await JobApplication.destroy({ where: { id: jobApplicationId } });
            return res.status(200).json({ status: true, message: "Job application deleted successfully." });
        } catch (error) {
            return res.status(500).json({ status: false, message: error.message });
        }
    }
}

module.exports = new JobApplicationController();