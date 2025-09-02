interface LoginCredentials {
    email: string
    password: string
  }
  
  interface SignupData {
    name: string
    email: string
    password: string
  }
  
  interface User {
    id: string
    name: string
    email: string
  }
  
  // Simulated user database
  const DEMO_USERS = [
    {
      id: '1',
      name: 'Demo User',
      email: 'demo@example.com',
      password: 'password123'
    },
    {
      id: '2',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123'
    }
  ]
  
  // Get stored users from localStorage or use demo users
  const getStoredUsers = () => {
    if (typeof window === 'undefined') return DEMO_USERS
    
    const stored = localStorage.getItem('registered_users')
    if (stored) {
      try {
        return [...DEMO_USERS, ...JSON.parse(stored)]
      } catch {
        return DEMO_USERS
      }
    }
    return DEMO_USERS
  }
  
  // Store new user in localStorage
  const storeUser = (userData: SignupData) => {
    if (typeof window === 'undefined') return
    
    const existingUsers = localStorage.getItem('registered_users')
    const users = existingUsers ? JSON.parse(existingUsers) : []
    
    const newUser = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      password: userData.password
    }
    
    users.push(newUser)
    localStorage.setItem('registered_users', JSON.stringify(users))
  }
  
  // Simulate network delay
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))
  
  // Simulate login API call
  export const simulateLogin = async (email: string, password: string): Promise<User> => {
    // Simulate network delay
    await delay(1000 + Math.random() * 1000)
    
    const users = getStoredUsers()
    const user = users.find(u => u.email === email && u.password === password)
    
    if (!user) {
      // Random chance of different error messages for realism
      const errorMessages = [
        'Invalid email or password',
        'Account not found',
        'Incorrect credentials'
      ]
      throw new Error(errorMessages[Math.floor(Math.random() * errorMessages.length)])
    }
    
    // Return user without password
    return {
      id: user.id,
      name: user.name,
      email: user.email
    }
  }
  
  // Simulate signup API call
  export const simulateSignup = async (userData: SignupData): Promise<void> => {
    // Simulate network delay
    await delay(1200 + Math.random() * 800)
    
    const users = getStoredUsers()
    
    // Check if email already exists
    if (users.some(u => u.email === userData.email)) {
      throw new Error('An account with this email already exists')
    }
    
    // Simulate random server errors (5% chance)
    if (Math.random() < 0.05) {
      throw new Error('Server error. Please try again later.')
    }
    
    // Store the new user
    storeUser(userData)
  }
  
  // Simulate password reset API call
  export const simulatePasswordReset = async (email: string): Promise<void> => {
    await delay(800 + Math.random() * 400)
    
    const users = getStoredUsers()
    if (!users.some(u => u.email === email)) {
      throw new Error('No account found with this email address')
    }
    
    // In a real app, this would send a password reset email
    console.log('Password reset email would be sent to:', email)
  }