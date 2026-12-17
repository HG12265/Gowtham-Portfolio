import { useCallback, useState } from 'react';

/**
 * Coordinates hover/focus emphasis and temporary orbital pause during direct node interaction.
 */
export function useOrbitInteraction({ onSelectSkill }) {
  const [hoveredSkillId, setHoveredSkillId] = useState(null);
  const [isInteracting, setIsInteracting] = useState(false);

  const handleNodeEnter = useCallback((skillId) => {
    setHoveredSkillId(skillId);
    setIsInteracting(true);
  }, []);

  const handleNodeLeave = useCallback(() => {
    setHoveredSkillId(null);
    setIsInteracting(false);
  }, []);

  const handleNodeSelect = useCallback(
    (skillId) => {
      if (typeof onSelectSkill === 'function') {
        onSelectSkill(skillId);
      }
    },
    [onSelectSkill]
  );

  return {
    hoveredSkillId,
    isInteracting,
    handleNodeEnter,
    handleNodeLeave,
    handleNodeSelect,
  };
}
