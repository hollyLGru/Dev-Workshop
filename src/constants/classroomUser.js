// Stand-in for an Auth0 profile when the four Auth0 env vars are unset.
// The claim names match what getAuthenticatedUser reads off a real session.
const classroomUser = {
  name: 'Jordan Hale',
  email: 'jordan.hale@conexon.us',
  roles: ['trainee'],
  clients: ['north-valley', 'prairie-ridge'],
  trainee: true,
  lead: false,
  contractor: null,
}

export default classroomUser
