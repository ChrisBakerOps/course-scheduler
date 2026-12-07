const express = require('express')
const router = express.Router()
const pool = require('../util/database')
const { getCoursesWithPrereqs, replaceCompletions } = require('../util/courseData')
const authenticateToken = require('../util/authenticateToken')

const isValidCompletionSet = (courses, completed) => {
    return completed.every(id => {
        const course = courses.find(c => c.id === id)
        return course && course.prerequisites.every(p => completed.includes(p))
    })
}

router.get('/completions', authenticateToken, async (req, res) => {
    const userId = req.user.id
    try {
        const [rows] = await pool.query(
            'SELECT course_id FROM completions WHERE user_id = ?', [userId]
        )
        res.json(rows.map(r => r.course_id))
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

router.put('/completions', authenticateToken, async (req, res) => {
    const userId    = req.user.id
    const courseIds = req.body
    try {
        if (!Array.isArray(courseIds) || !courseIds.every(Number.isInteger)) {
            return res.status(400).json({ error: 'Send an array of course ids' })
        }
        const completed = [...new Set(courseIds)]

        const courses = await getCoursesWithPrereqs(pool)
        if (!isValidCompletionSet(courses, completed)) {
            return res.status(400).json({ error: 'A completed course is missing a prerequisite' })
        }

        await replaceCompletions(pool, userId, completed)
        res.json(completed.sort((a, b) => a - b))
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

module.exports = router