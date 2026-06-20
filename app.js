var app = angular.module('portfolioApp', ['ngRoute']);

// --- ROUTING CONFIGURATION ---
app.config(function($routeProvider) {
    $routeProvider
        .when('/', {
            templateUrl: 'template/login.html',
            controller: 'AuthController' // Added the AuthController here
        })
        .when('/register', {
            templateUrl: 'template/register.html',
            controller: 'AuthController' // Added the AuthController here
        })
        .when('/home', {
            templateUrl: 'template/home.html'
        })
        .when('/resume', {
            templateUrl: 'template/resume.html',
            controller: 'BuilderController'
        })
        .when('/certificate', {
            templateUrl: 'template/certificate.html',
            controller: 'BuilderController'
        })
        .otherwise({
            redirectTo: '/'
        });
});

// --- NEW: AUTHENTICATION CONTROLLER ---
app.controller('AuthController', function($scope, $location) {
    // Object to hold the typed username and password
    $scope.userCreds = { username: '', password: '' };
    $scope.errorMessage = '';

    // Registration Function
    $scope.register = function() {
        if ($scope.userCreds.username && $scope.userCreds.password) {
            // Save to browser's Local Storage
            localStorage.setItem('savedUsername', $scope.userCreds.username);
            localStorage.setItem('savedPassword', $scope.userCreds.password);
            
            // Alert the user and redirect to login
            alert('Registration successful! Please login with your new credentials.');
            $location.path('/'); 
        } else {
            $scope.errorMessage = "Please fill in both fields to register.";
        }
    };

    // Login Function
    $scope.login = function() {
        // Retrieve the saved credentials from Local Storage
        var storedUser = localStorage.getItem('savedUsername');
        var storedPass = localStorage.getItem('savedPassword');

        // Check 1: Does it match what they registered?
        if ($scope.userCreds.username === storedUser && $scope.userCreds.password === storedPass) {
            $location.path('/home'); 
        } 
        // Check 2: EMERGENCY FAILSAFE FOR PRESENTATION
        else if ($scope.userCreds.username === 'admin' && $scope.userCreds.password === 'admin') {
            $location.path('/home');
        } 
        // Fail: Wrong password or no account
        else {
            $scope.errorMessage = "Invalid username or password. Did you register?";
        }
    };
});

// --- EXISTING: BUILDER CONTROLLER ---
app.controller('BuilderController', function($scope) {
    $scope.user = { name: '', title: '', bio: '', skills: '' };

    $scope.getSkillsArray = function(skillsString) {
        if (!skillsString) return [];
        return skillsString.split(',').map(function(s) { return s.trim(); }).filter(function(s) { return s.length > 0; });
    };

    $scope.printPDF = function() { window.print(); };
});