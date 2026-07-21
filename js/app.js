var app=angular.module('campus360',[])

app.controller("dashboardController", function($scope) {

    console.log("Dashboard controller loaded")

    $scope.collegeName = "FISAT";
    $scope.totalStudents = 1200;
    $scope.totalFaculty = 85;
    console.log("dashboard controller is loaded");

    $scope.students=[
        "gadha","liya","jo","hari"];

    $scope.addstudent=function(){

        $scope.totalStudents++
    };

});
