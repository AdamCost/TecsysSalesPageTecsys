/**
 * RoleScopeContext.jsx — Context for Role × Scope assessment architecture
 *
 * Manages:
 * - Selected role (determines framing and default scopes)
 * - Selected scopes (determines which questions appear)
 * - URL param persistence for shareability
 *
 * URL params: ?role=sc-vp&scopes=csc,nursing,procedural
 */

import { createContext, useContext, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ROLES, getRoleById, getDefaultScopesForRole, getFramingKeyForRole } from '../data/roles';
import { SCOPES, urlParamToScopes, scopesToUrlParam } from '../data/scopes';

const RoleScopeContext = createContext();

export function RoleScopeProvider({ children }) {
  const [searchParams, setSearchParams] = useSearchParams();

  // Parse role from URL
  const roleId = searchParams.get('role') || null;
  const role = roleId ? getRoleById(roleId) : null;

  // Parse scopes from URL (or use role defaults if role selected but no scopes specified)
  const scopesParam = searchParams.get('scopes');
  const selectedScopes = useMemo(() => {
    if (scopesParam) {
      return urlParamToScopes(scopesParam);
    }
    if (role) {
      return role.defaultScopes || [];
    }
    return [];
  }, [scopesParam, role]);

  // Get the framing key for the current role (used for insight cluster lookups)
  const framingKey = useMemo(() => {
    return role ? getFramingKeyForRole(roleId) : 'default';
  }, [role, roleId]);

  // Set role and auto-populate default scopes
  const setRole = useCallback((newRoleId) => {
    const newRole = getRoleById(newRoleId);
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (newRoleId) {
        newParams.set('role', newRoleId);
        // Set default scopes for this role
        if (newRole?.defaultScopes) {
          newParams.set('scopes', scopesToUrlParam(newRole.defaultScopes));
        }
      } else {
        newParams.delete('role');
        newParams.delete('scopes');
      }
      return newParams;
    });
  }, [setSearchParams]);

  // Set scopes directly (user can customize after role selection)
  const setScopes = useCallback((newScopes) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (newScopes && newScopes.length > 0) {
        newParams.set('scopes', scopesToUrlParam(newScopes));
      } else {
        newParams.delete('scopes');
      }
      return newParams;
    });
  }, [setSearchParams]);

  // Toggle a single scope on/off
  const toggleScope = useCallback((scopeId) => {
    setScopes(
      selectedScopes.includes(scopeId)
        ? selectedScopes.filter(s => s !== scopeId)
        : [...selectedScopes, scopeId]
    );
  }, [selectedScopes, setScopes]);

  // Reset role and scopes
  const reset = useCallback(() => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      newParams.delete('role');
      newParams.delete('scopes');
      return newParams;
    });
  }, [setSearchParams]);

  // Check if a scope is selected
  const isScopeSelected = useCallback((scopeId) => {
    return selectedScopes.includes(scopeId);
  }, [selectedScopes]);

  // Get scope objects for selected scopes
  const selectedScopeObjects = useMemo(() => {
    return SCOPES.filter(s => selectedScopes.includes(s.id));
  }, [selectedScopes]);

  const value = {
    // State
    role,
    roleId,
    selectedScopes,
    selectedScopeObjects,
    framingKey,

    // Computed
    hasRole: !!role,
    hasScopes: selectedScopes.length > 0,
    isReady: !!role && selectedScopes.length > 0,

    // Actions
    setRole,
    setScopes,
    toggleScope,
    isScopeSelected,
    reset,

    // Data references
    allRoles: ROLES,
    allScopes: SCOPES,
  };

  return (
    <RoleScopeContext.Provider value={value}>
      {children}
    </RoleScopeContext.Provider>
  );
}

export const useRoleScope = () => {
  const context = useContext(RoleScopeContext);
  if (!context) {
    throw new Error('useRoleScope must be used within a RoleScopeProvider');
  }
  return context;
};

export default RoleScopeContext;
