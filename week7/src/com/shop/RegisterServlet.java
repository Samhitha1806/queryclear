package com.shop;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.*;
import java.sql.*;

public class RegisterServlet extends HttpServlet {
    protected void doPost(HttpServletRequest req,
                          HttpServletResponse res)
    throws ServletException, IOException {

        String name     = req.getParameter("name");
        String email    = req.getParameter("email");
        String password = req.getParameter("password");

        try {
            Connection con = DBConnection.getConnection();
            PreparedStatement ps = con.prepareStatement(
                "INSERT INTO users(name,email,password) VALUES(?,?,?)"
            );
            ps.setString(1, name);
            ps.setString(2, email);
            ps.setString(3, password);
            ps.executeUpdate();
            con.close();
            res.sendRedirect("login.jsp?registered=1");
        } catch (Exception e) {
            // Print exact error to browser
            res.setContentType("text/html");
            PrintWriter out = res.getWriter();
            out.println("<h2>Error Details:</h2>");
            out.println("<p>" + e.getMessage() + "</p>");
            out.println("<p>" + e.getClass().getName() + "</p>");
        }
    }
}