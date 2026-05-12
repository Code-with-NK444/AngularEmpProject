import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { EmployeeService } from '../../services/employee';

import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-dashboard',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './employee-dashboard.html',

  styleUrl: './employee-dashboard.css'
})

export class EmployeeDashboard implements OnInit {

  employees: Employee[] = [];

  selectedEmployee?: Employee;

  constructor(private employeeService: EmployeeService) {
  }

  ngOnInit(): void {

    this.loadEmployees();
  }

  loadEmployees(): void {

    this.employeeService.getEmployees().subscribe({

      next: (response: Employee[]) => {

        this.employees = response;
      },

      error: (error) => {

        console.error(error);
      }
    });
  }

  selectEmployee(employee: Employee): void {

    this.selectedEmployee = employee;
  }
}