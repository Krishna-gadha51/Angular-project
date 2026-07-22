var app =angular.module('campus360',[]);

app.controller("dashboardcontroller",function($scope){


  $scope.collegename="FiSaT";
  $scope.totalStudents = 1200;
  $scope.totalFaculty = 120;
  console.log("dashboard controller is loaded");

  $scope.students=[

    "gadha","Rahul","jo","abin"
  ];

    $scope.fees = 25600;

    $scope.today = new Date();

    $scope.departments=[

        "cse","MCA","MBA","MCOM","EEE","BCA"


    ];


    $scope.selectedDepartment="MCA";

    $scope.addstudent=function(){

    $scope.totalStudents++;
  };
});