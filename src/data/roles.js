/**
 * roles.js — Role definitions for the Role × Scope assessment architecture
 *
 * Each role has:
 * - id: unique identifier used in URL params
 * - label: display name
 * - department: grouping for UI (supply-chain, clinical, pharmacy, finance, it)
 * - altitude: executive | director | manager (determines language style)
 * - defaultScopes: which scopes are pre-selected when this role is chosen
 * - framingKey: key used to lookup role-specific framing in insightClusters
 * - languageStyle: strategic | operational | tactical
 */

export const DEPARTMENTS = [
  { id: 'supply-chain', label: 'Supply Chain', icon: 'Warehouse' },
  { id: 'clinical', label: 'Clinical', icon: 'Heart' },
  { id: 'pharmacy', label: 'Pharmacy', icon: 'Pill' },
  { id: 'finance', label: 'Finance', icon: 'DollarSign' },
  { id: 'it', label: 'IT', icon: 'Monitor' },
];

export const ROLES = [
  // ═══════════════════════════════════════════════════════════
  // SUPPLY CHAIN ROLES
  // ═══════════════════════════════════════════════════════════
  {
    id: 'sc-vp',
    label: 'SVP / VP Supply Chain',
    department: 'supply-chain',
    altitude: 'executive',
    defaultScopes: ['csc', 'nursing', 'procedural', 'pharmacy', 'transport', 'enterprise'],
    framingKey: 'supply-chain-executive',
    languageStyle: 'strategic',
  },
  {
    id: 'sc-director',
    label: 'Supply Chain Director',
    department: 'supply-chain',
    altitude: 'director',
    defaultScopes: ['csc', 'nursing', 'procedural', 'transport'],
    framingKey: 'supply-chain-director',
    languageStyle: 'operational',
  },
  {
    id: 'sc-manager',
    label: 'Supply Chain Manager / Supervisor',
    department: 'supply-chain',
    altitude: 'manager',
    defaultScopes: ['csc'],
    framingKey: 'supply-chain-manager',
    languageStyle: 'tactical',
  },

  // ═══════════════════════════════════════════════════════════
  // CLINICAL ROLES
  // ═══════════════════════════════════════════════════════════
  {
    id: 'cno',
    label: 'CNO / VP Nursing',
    department: 'clinical',
    altitude: 'executive',
    defaultScopes: ['nursing', 'procedural'],
    framingKey: 'clinical-executive',
    languageStyle: 'strategic',
  },
  {
    id: 'nursing-director',
    label: 'Director (Nursing / Med-Surg)',
    department: 'clinical',
    altitude: 'director',
    defaultScopes: ['nursing'],
    framingKey: 'clinical-director-medsurg',
    languageStyle: 'operational',
  },
  {
    id: 'periop-director',
    label: 'Director (Perioperative / Procedural)',
    department: 'clinical',
    altitude: 'director',
    defaultScopes: ['procedural'],
    framingKey: 'clinical-director-procedural',
    languageStyle: 'operational',
  },
  {
    id: 'clinical-manager',
    label: 'Manager (Floor or Procedural)',
    department: 'clinical',
    altitude: 'manager',
    defaultScopes: ['nursing'],
    framingKey: 'clinical-manager-medsurg',
    languageStyle: 'tactical',
  },

  // ═══════════════════════════════════════════════════════════
  // PHARMACY ROLES
  // ═══════════════════════════════════════════════════════════
  {
    id: 'pharmacy-vp',
    label: 'VP / Chief Pharmacy Officer',
    department: 'pharmacy',
    altitude: 'executive',
    defaultScopes: ['pharmacy', 'enterprise'],
    framingKey: 'pharmacy-executive',
    languageStyle: 'strategic',
  },
  {
    id: 'pharmacy-director',
    label: 'Director of Pharmacy',
    department: 'pharmacy',
    altitude: 'director',
    defaultScopes: ['pharmacy'],
    framingKey: 'pharmacy-director',
    languageStyle: 'operational',
  },
  {
    id: 'pharmacy-manager',
    label: 'Pharmacy Operations Manager',
    department: 'pharmacy',
    altitude: 'manager',
    defaultScopes: ['pharmacy'],
    framingKey: 'pharmacy-manager',
    languageStyle: 'tactical',
  },

  // ═══════════════════════════════════════════════════════════
  // FINANCE ROLES
  // ═══════════════════════════════════════════════════════════
  {
    id: 'cfo',
    label: 'CFO',
    department: 'finance',
    altitude: 'executive',
    defaultScopes: ['enterprise', 'csc', 'nursing', 'procedural', 'pharmacy', 'transport'],
    framingKey: 'finance-executive',
    languageStyle: 'strategic',
  },
  {
    id: 'vp-finance',
    label: 'VP Finance',
    department: 'finance',
    altitude: 'director',
    defaultScopes: ['enterprise'],
    framingKey: 'finance-director',
    languageStyle: 'operational',
  },

  // ═══════════════════════════════════════════════════════════
  // IT ROLES
  // ═══════════════════════════════════════════════════════════
  {
    id: 'cio',
    label: 'CIO',
    department: 'it',
    altitude: 'executive',
    defaultScopes: ['enterprise'],
    framingKey: 'it-executive',
    languageStyle: 'strategic',
  },
  {
    id: 'it-director',
    label: 'Director / VP IT',
    department: 'it',
    altitude: 'director',
    defaultScopes: ['enterprise'],
    framingKey: 'it-director',
    languageStyle: 'operational',
  },
  {
    id: 'it-manager',
    label: 'Applications / Integration Manager',
    department: 'it',
    altitude: 'manager',
    defaultScopes: ['enterprise'],
    framingKey: 'it-manager',
    languageStyle: 'tactical',
  },
];

// ═══════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════

/**
 * Get a role by ID
 */
export const getRoleById = (roleId) => ROLES.find(r => r.id === roleId);

/**
 * Get all roles for a department
 */
export const getRolesByDepartment = (departmentId) =>
  ROLES.filter(r => r.department === departmentId);

/**
 * Get the framing key for a role (used to lookup in insightClusters)
 */
export const getFramingKeyForRole = (roleId) => {
  const role = getRoleById(roleId);
  return role?.framingKey || 'default';
};

/**
 * Get default scopes for a role
 */
export const getDefaultScopesForRole = (roleId) => {
  const role = getRoleById(roleId);
  return role?.defaultScopes || [];
};

/**
 * Group roles by department for UI display
 */
export const getRolesGroupedByDepartment = () => {
  return DEPARTMENTS.map(dept => ({
    ...dept,
    roles: getRolesByDepartment(dept.id),
  }));
};
