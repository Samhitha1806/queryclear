package com.shop;

import java.sql.Connection;
import java.sql.DriverManager;

public class DBConnection {
    static final String URL = "jdbc:mysql://localhost:3306/shoppingcart";
    static final String USER = "root";
    static final String PASS = "Ande@2006";

    public static Connection getConnection() throws Exception {
        Class.forName("com.mysql.cj.jdbc.Driver");
        return DriverManager.getConnection(URL, USER, PASS);
    }
}

// xcopy /E /I /Y "C:\Users\HP\OneDrive\lab internal practice\week7" "C:\Users\HP\Downloads\apache-tomcat-10.1.54-windows-x64\apache-tomcat-10.1.54\webapps\week7"

// set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.18.8-hotspot
// set CATALINA_HOME=C:\Users\HP\Downloads\apache-tomcat-10.1.54-windows-x64\apache-tomcat-10.1.54
// "C:\Users\HP\Downloads\apache-tomcat-10.1.54-windows-x64\apache-tomcat-10.1.54\bin\startup.bat"


// http://localhost:8080/week7/register.jsp
