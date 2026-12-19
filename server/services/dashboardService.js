import Student from '../models/Student.js';

export const getDashboardStats = async () => {
  const [
    totalStudents,
    activeStudents,
    inactiveStudents,
    graduatedStudents,
    departmentDistribution,
    statusDistribution,
    enrollmentOverTime,
    recentStudents,
  ] = await Promise.all([
    Student.countDocuments(),
    Student.countDocuments({ status: 'Active' }),
    Student.countDocuments({ status: 'Inactive' }),
    Student.countDocuments({ status: 'Graduated' }),
    Student.aggregate([
      { $group: { _id: '$department', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
    Student.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    Student.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$enrollmentDate' },
            month: { $month: '$enrollmentDate' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 12 },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]),
    Student.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select(
        'firstName lastName studentId course department status enrollmentDate profileImage'
      )
      .lean({ virtuals: true }),
  ]);

  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];

  return {
    stats: {
      totalStudents,
      activeStudents,
      inactiveStudents,
      graduatedStudents,
      activePercentage:
        totalStudents > 0
          ? Math.round((activeStudents / totalStudents) * 100)
          : 0,
      inactivePercentage:
        totalStudents > 0
          ? Math.round((inactiveStudents / totalStudents) * 100)
          : 0,
      graduatedPercentage:
        totalStudents > 0
          ? Math.round((graduatedStudents / totalStudents) * 100)
          : 0,
    },
    departmentDistribution: departmentDistribution.map((d) => ({
      name: d._id,
      value: d.count,
    })),
    statusDistribution: statusDistribution.map((s) => ({
      name: s._id,
      value: s.count,
    })),
    enrollmentOverTime: enrollmentOverTime.map((e) => ({
      month: `${monthNames[e._id.month - 1]} ${e._id.year}`,
      count: e.count,
    })),
    recentStudents,
  };
};