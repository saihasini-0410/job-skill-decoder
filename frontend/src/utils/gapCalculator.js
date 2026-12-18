/**
 * Computes transparent, explainable skill-gap buckets and compulsory skill coverage.
 * Every number returned here maps directly to visible counts and an explicit formula—
 * never an opaque prediction or guaranteed eligibility claim.
 */
export function computeSkillGapSummary(technicalSkills = [], softSkills = [], skillStatuses = {}) {
  const allSkills = [
    ...technicalSkills.map((s) => ({ ...s, kind: 'technical' })),
    ...softSkills.map((s) => ({ ...s, kind: 'soft' })),
  ];

  const compulsory = allSkills.filter((s) => s.requirement_type === 'compulsory');
  const preferred = allSkills.filter((s) => s.requirement_type === 'preferred');

  const getStatus = (skillId) => skillStatuses[skillId] || null;

  const assessedCount = allSkills.filter((s) => Boolean(getStatus(s.id))).length;

  const urgentGaps = compulsory.filter((s) => getStatus(s.id) === 'unknown');
  const inProgressCompulsory = compulsory.filter((s) => getStatus(s.id) === 'learning');
  const knownCompulsory = compulsory.filter((s) => getStatus(s.id) === 'known');
  const unassessedCompulsory = compulsory.filter((s) => !getStatus(s.id));

  const preferredGaps = preferred.filter((s) => {
    const status = getStatus(s.id);
    return status === 'unknown' || status === 'learning';
  });
  const knownPreferred = preferred.filter((s) => getStatus(s.id) === 'known');

  const strengths = allSkills.filter((s) => getStatus(s.id) === 'known');

  // Explainable coverage calculation over compulsory skills:
  // Already Know = 1.0 credit, Learning = 0.5 credit, Don't Know / Unassessed = 0.0 credit
  const compulsoryTotal = compulsory.length;
  const weightedCompulsoryPoints = knownCompulsory.length * 1.0 + inProgressCompulsory.length * 0.5;
  const compulsoryCoveragePercent =
    compulsoryTotal > 0 ? Math.round((weightedCompulsoryPoints / compulsoryTotal) * 100) : 100;

  return {
    allSkills,
    totalCount: allSkills.length,
    assessedCount,
    compulsoryTotal,
    preferredTotal: preferred.length,
    knownCompulsoryCount: knownCompulsory.length,
    learningCompulsoryCount: inProgressCompulsory.length,
    unknownCompulsoryCount: urgentGaps.length,
    unassessedCompulsoryCount: unassessedCompulsory.length,
    knownPreferredCount: knownPreferred.length,
    weightedCompulsoryPoints,
    compulsoryCoveragePercent,
    urgentGaps,
    inProgressCompulsory,
    preferredGaps,
    strengths,
  };
}

export function computeRoadmapProgress(roadmapSteps = [], checkedTasks = {}) {
  let totalTasks = 0;
  let completedTasks = 0;
  let completedSteps = 0;

  for (const step of roadmapSteps) {
    const tasks = step.checklist_tasks || [];
    totalTasks += tasks.length;
    let stepDoneCount = 0;
    tasks.forEach((_, idx) => {
      const key = `${step.id}::${idx}`;
      if (checkedTasks[key]) {
        completedTasks += 1;
        stepDoneCount += 1;
      }
    });
    if (tasks.length > 0 && stepDoneCount === tasks.length) {
      completedSteps += 1;
    }
  }

  const percent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return {
    totalTasks,
    completedTasks,
    totalSteps: roadmapSteps.length,
    completedSteps,
    percent,
  };
}
