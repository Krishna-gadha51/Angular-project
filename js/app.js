var app = angular.module('campus360', []);

app.controller("dashboardcontroller", function ($scope) {

    $scope.collegename = "FiSaT";
    $scope.totalStudents = 1200;
    $scope.totalFaculty = 120;

    console.log("dashboard controller is loaded");

    $scope.students = [
        "gadha",
        "Rahul",
        "jo",
        "abin"
    ];

    $scope.fees = 25600;

    $scope.today = new Date();

    $scope.departments = [
        "cse",
        "mca",
        "mba",
        "mcom",
        "eee",
        "bca"
    ];

    $scope.selectedDept = "mca";

    $scope.showDashboard = true;
    $scope.showStudents = false;

    $scope.isDisabled = true;

    $scope.allowAdmission = function () {
        $scope.isDisabled = false;
    };

    $scope.isReadOnly = true;

    $scope.toggleReadOnly = function () {
        $scope.isReadOnly = !$scope.isReadOnly;
    };

    $scope.addstudent = function () {
        $scope.totalStudents++;
    };

});