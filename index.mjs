import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://smqmgjkgbcjaddmvypjn.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNtcW1namtnYmNqYWRkbXZ5cGpuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwMjczODYsImV4cCI6MjA5MzYwMzM4Nn0.bx_SwprYhALnKRIcduMm8d5NO_RGT1-swj0ticPd0BM'
const supabase = createClient(supabaseUrl, supabaseKey)
async function obtenerEstudiantes() {
const { data, error } = await supabase
.from('estudiantes')
.select('*')
if (error) {
console.log('Error:', error)
} else {
console.log('Datos:', data)
}
}
obtenerEstudiantes()