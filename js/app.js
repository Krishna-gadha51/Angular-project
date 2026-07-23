var app =angular.module('campus360',[]);

app.controller("dashboardcontroller",function($scope){


  $scope.collegename="FiSaT";
  $scope.totalStudents = 1200;
  $scope.totalFaculty = 120;
  console.log("dashboard controller is loaded");

  $scope.students=[

    "Ann","Rahul","Jhon","Ferran"
  ];

    $scope.fees = 25600;

    $scope.today = new Date();

    $scope.departments=[
      
      "cse","mca","mba","bca"
    
    ];
    $scope.selectedDept="cse";

    $scope.isDisabled=true;

    $scope.allowAdmission=function()
    {
      $scope.isDisabled=false;
    };

      $scope.isReadOnly=true;
      $scope.toggleReadOnly=function()
      {
      $scope.isReadOnly = !$scope.isReadOnly;
      };

  $scope.student = {};

$scope.registerStudent=function(){
  alert("register succefull")
}
    $scope.addstudent = function () {

        $scope.totalstudents++;
    };

    $scope.addfaculty = function () {
        $scope.totalfaculty++;
    };

    console.log("Dashboard controller is loaded");
});