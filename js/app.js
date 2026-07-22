var app =angular.module('campus360',[]);

app.controller("dashboardcontroller",function($scope){


  $scope.collegename="fisat";
  $scope.totalStudents = 1200;
  $scope.totalFaculty = 85;
  console.log("dashboard controller is loaded");

  $scope.students=[

    "Ann","Rahul","Jhon","Ferran"
  ];
  $scope.addstudent=function(){

    $scope.totalStudents++;

    $scope.showStudents=true;

    $scope.showDashboard=true;


  };
});