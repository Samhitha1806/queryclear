package com.shop;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.*;

public class LogoutServlet extends HttpServlet {
    protected void doGet(HttpServletRequest req,
                         HttpServletResponse res)
    throws ServletException, IOException {
        req.getSession().invalidate();
        res.sendRedirect("login.jsp?logout=1");
    }
}