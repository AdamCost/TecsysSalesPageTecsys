import { useMemo, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { decodeScores, encodeScores, getPriorityAreas, getQuickWins, getRecommendedSubAreas } from '../data/assessmentRouting';
import { getMaturityLevel } from '../data/assessment';

/**
 * Hook to access assessment context from URL
 * Returns null values when no assessment context exists (normal browsing)
 */
export function useAssessmentContext() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Parse assessment data from URL
  const assessmentData = useMemo(() => {
    const encoded = searchParams.get('assessment');
    if (!encoded) return null;

    const scores = decodeScores(encoded);
    if (!scores) return null;

    return {
      scores,
      priorityAreas: getPriorityAreas(scores),
      quickWins: getQuickWins(scores),
      hasContext: true,
    };
  }, [searchParams]);

  // Check if assessment context is present
  const hasAssessmentContext = assessmentData?.hasContext || false;

  // Get score for a specific area
  const getAreaScore = useCallback((areaId) => {
    if (!assessmentData?.scores) return null;
    return assessmentData.scores[areaId] || null;
  }, [assessmentData]);

  // Get maturity level for an area
  const getAreaMaturity = useCallback((areaId) => {
    const score = getAreaScore(areaId);
    if (score === null) return null;
    return getMaturityLevel(score);
  }, [getAreaScore]);

  // Check if an area is recommended (low score)
  const isAreaRecommended = useCallback((areaId) => {
    if (!hasAssessmentContext) return false;
    const score = getAreaScore(areaId);
    return score !== null && score < 3;
  }, [hasAssessmentContext, getAreaScore]);

  // Check if a sub-area is in a recommended territory
  const isSubAreaRecommended = useCallback((subAreaId, territoryId) => {
    if (!hasAssessmentContext) return false;
    const score = getAreaScore(territoryId);
    return score !== null && score < 3;
  }, [hasAssessmentContext, getAreaScore]);

  // Get recommendation details for a sub-area
  const getSubAreaRecommendation = useCallback((subAreaId, territoryId) => {
    if (!hasAssessmentContext) return null;
    const score = getAreaScore(territoryId);
    if (score === null) return null;

    const recommendations = getRecommendedSubAreas(territoryId, score);
    return recommendations.find(r => r.subAreaId === subAreaId)?.recommendation || null;
  }, [hasAssessmentContext, getAreaScore]);

  // Navigate with assessment context preserved
  const navigateWithContext = useCallback((path) => {
    if (!assessmentData?.scores) {
      navigate(path);
      return;
    }
    const encoded = encodeScores(assessmentData.scores);
    navigate(`${path}?assessment=${encoded}`);
  }, [navigate, assessmentData]);

  // Clear assessment context
  const clearAssessmentContext = useCallback(() => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('assessment');
    setSearchParams(newParams);
  }, [searchParams, setSearchParams]);

  // Get gap to "Leading" for an area
  const getAreaGap = useCallback((areaId) => {
    const score = getAreaScore(areaId);
    if (score === null) return null;
    return 5 - score;
  }, [getAreaScore]);

  return {
    // Data
    hasAssessmentContext,
    scores: assessmentData?.scores || null,
    priorityAreas: assessmentData?.priorityAreas || [],
    quickWins: assessmentData?.quickWins || [],

    // Functions
    getAreaScore,
    getAreaMaturity,
    getAreaGap,
    isAreaRecommended,
    isSubAreaRecommended,
    getSubAreaRecommendation,
    navigateWithContext,
    clearAssessmentContext,
  };
}

export default useAssessmentContext;
